<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="s"
>
  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Mapa do site | Arabie Bezri Hermont</title>
        <style>
          :root {
            color-scheme: light;
            font-family: Arial, Helvetica, sans-serif;
            color: #303b3d;
            background: #f7f8f8;
          }
          body { margin: 0; padding: 40px 20px; }
          main { max-width: 1100px; margin: 0 auto; }
          header { margin-bottom: 24px; }
          h1 { margin: 0 0 8px; color: #713c3c; font-size: 30px; }
          p { margin: 0; color: #5c6b6b; line-height: 1.6; }
          .count { margin-top: 12px; font-size: 14px; }
          .table-wrap {
            overflow-x: auto;
            background: white;
            border: 1px solid #e2e7e7;
            border-radius: 10px;
            box-shadow: 0 4px 18px rgba(48, 59, 61, .06);
          }
          table { width: 100%; border-collapse: collapse; text-align: left; }
          th, td { padding: 14px 16px; border-bottom: 1px solid #edf0f0; }
          th {
            background: #f1f4f4;
            color: #465253;
            font-size: 12px;
            letter-spacing: .04em;
            text-transform: uppercase;
          }
          tr:last-child td { border-bottom: 0; }
          td { font-size: 14px; }
          td.url { overflow-wrap: anywhere; }
          a { color: #713c3c; text-decoration: none; }
          a:hover { text-decoration: underline; }
          td.numeric { white-space: nowrap; }
          footer { padding: 18px 2px; color: #687677; font-size: 12px; }
          @media (max-width: 640px) {
            body { padding: 24px 12px; }
            h1 { font-size: 24px; }
            th, td { padding: 11px 10px; }
            td { font-size: 12px; }
          }
        </style>
      </head>
      <body>
        <main>
          <header>
            <h1>Mapa do site</h1>
            <p>Endereços das páginas disponíveis no site de Arabie Bezri Hermont.</p>
            <p class="count">
              <xsl:value-of select="count(s:urlset/s:url)" /> páginas listadas
            </p>
          </header>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Endereço</th>
                  <th>Última atualização</th>
                  <th>Frequência</th>
                  <th>Prioridade</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="s:urlset/s:url">
                  <tr>
                    <td class="url">
                      <a href="{s:loc}">
                        <xsl:value-of select="s:loc" />
                      </a>
                    </td>
                    <td><xsl:value-of select="s:lastmod" /></td>
                    <td><xsl:value-of select="s:changefreq" /></td>
                    <td class="numeric"><xsl:value-of select="s:priority" /></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>
          <footer>Este sitemap XML também é utilizado por mecanismos de busca.</footer>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
