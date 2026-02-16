import { createServer, profileTools } from "staruml-controller-mcp-core"

export function createProfileServer() {
    return createServer("staruml-controller-profile", "1.0.0", profileTools)
}
