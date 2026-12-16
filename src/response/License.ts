/** License texts shipped with a package release (optional navigation capability). */
export interface License {
    name: string
    version: string
    /** Content of the artifact `LICENSE` file (plain text), `null` when the release has none. */
    license_text: string | null
    /** Content of the artifact `NOTICE` file (plain text), `null` when the release has none. */
    notice_text: string | null
}
