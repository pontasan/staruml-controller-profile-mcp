#!/usr/bin/env node
import { apiGet, apiPost, apiDelete, encId, runTest } from './test-utils.mjs';

const DIR = import.meta.dirname;

await runTest('profile', DIR, async (ctx) => {
  let s = ctx.step('Create profile diagram');
  let diagramId;
  try {
    const res = await apiPost('/api/profile/diagrams', { name: 'Test Profile' });
    diagramId = res.data._id;
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }

  // Create stereotype
  s = ctx.step('Create stereotype (Entity)');
  let stereoId;
  try {
    const res = await apiPost('/api/profile/stereotypes', { diagramId, name: 'Entity', x1: 50, y1: 50, x2: 220, y2: 150 });
    stereoId = res.data._id;
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }

  // Add attribute to stereotype
  s = ctx.step('Add attribute to Entity stereotype');
  try {
    await apiPost(`/api/profile/stereotypes/${encId(stereoId)}/attributes`, { name: 'tableName', type: 'String' });
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }

  // Create metaclass
  s = ctx.step('Create metaclass (UMLClass)');
  let metaId;
  try {
    const res = await apiPost('/api/profile/metaclasses', { diagramId, name: 'UMLClass', x1: 350, y1: 50, x2: 500, y2: 130 });
    metaId = res.data._id;
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }

  // Create extension
  s = ctx.step('Create extension: Entity → UMLClass');
  try {
    await apiPost('/api/profile/extensions', { diagramId, sourceId: stereoId, targetId: metaId });
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }

  await ctx.layoutDiagram(diagramId);
  await ctx.exportDiagram(diagramId, 'Export profile image');

  s = ctx.step('Delete diagram');
  try {
    await apiDelete(`/api/profile/diagrams/${encId(diagramId)}`);
    s.pass();
  } catch (e) { s.fail(e.message); throw e; }
});
