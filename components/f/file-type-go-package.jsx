import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cyqx2942o {
  stroke-width: var(--svg-stroke-width--0-12px, 0.12px);
}

.dwc875bis {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("M4.05 22.01h8.82v3.4H4.05z");
}

.g6-pc5m3q {
  fill: var(--svg-color--ce3262, #ce3262);
}

.l3-ts4aox {
  fill: var(--svg-color--efc75e, #efc75e);
  d: path("M13.28 3.67h4.05l1.37 6h-6.8q.7-3 1.37-6");
}

.pa1k3-bfx {
  fill: var(--svg-color--dbb551, #dbb551);
  d: path("M11.9 9.67h6.79v6.34l-.2.02h-6.34l-.24-.02z");
}

.r2k2lxbsi {
  fill: var(--svg-color--f2e6c9, #f2e6c9);
  d: path("M7.4 3.68q2.94-.02 5.87 0L11.9 9.66H2.12zm9.93-.01h5.86l5.29 6h-9.8z");
}

.tij12ebzf {
  fill: var(--svg-color--e7bf55, #e7bf55);
  d: path("M2.12 9.66h9.78v6.35l.25.01h6.54V9.67h9.79v18.3H2.12z");
}

.wucn6ybko {
  d: path("M24.62 25.12a4.5 4.5 0 0 1-2.89-1.05a3.8 3.8 0 0 1-1.28-2.29a4.6 4.6 0 0 1 .96-3.58a5 5 0 0 1 3.32-1.97a4.4 4.4 0 0 1 3.36.61a3.7 3.7 0 0 1 1.68 2.63a4.6 4.6 0 0 1-1.36 4.02a5.4 5.4 0 0 1-2.85 1.5q-.47.09-.94.12m2.82-4.79l-.04-.4a1.95 1.95 0 0 0-2.23-1.6l-.18.03a2.6 2.6 0 0 0-2.08 2.06A2 2 0 0 0 24 22.64a2.2 2.2 0 0 0 1.94-.06a2.6 2.6 0 0 0 1.5-2.26");
}

.zpdhqqbgz {
  d: path("M7.34 18.78q-.07 0-.03-.06l.24-.32a.2.2 0 0 1 .13-.06h4.22q.07 0 .04.07l-.2.3a.2.2 0 0 1-.11.08zm-1.78 1.09q-.07 0-.04-.06l.24-.32a.2.2 0 0 1 .13-.06h5.4a.06.06 0 0 1 .06.07l-.1.29a.1.1 0 0 1-.1.07zm2.85 1.1q-.08-.02-.03-.09l.16-.3a.2.2 0 0 1 .12-.06h2.37q.07 0 .07.08l-.02.28a.1.1 0 0 1-.09.08zm12.3-2.4l-2 .51c-.17.05-.19.06-.34-.11a2 2 0 0 0-.55-.45a2.1 2.1 0 0 0-2.15.18a2.6 2.6 0 0 0-1.2 2.24a1.9 1.9 0 0 0 1.59 1.86q1.21.14 2.02-.79l.31-.42h-2.27c-.26 0-.32-.16-.24-.36c.16-.37.44-.99.61-1.28a.3.3 0 0 1 .3-.2h4.3q0 .47-.07.96a5 5 0 0 1-.97 2.31a5 5 0 0 1-3.37 2.02a4.2 4.2 0 0 1-3.18-.8a3.8 3.8 0 0 1-1.5-2.61a4.7 4.7 0 0 1 1-3.46a5.2 5.2 0 0 1 3.31-2.05a4 4 0 0 1 3.14.57a4 4 0 0 1 1.37 1.67q.1.15-.11.2");
}
</style><g class="cyqx2942o"><path class="r2k2lxbsi"/><path class="l3-ts4aox"/><path class="tij12ebzf"/><path class="pa1k3-bfx"/><path class="dwc875bis"/><g class="g6-pc5m3q"><path class="zpdhqqbgz"/><path class="wucn6ybko"/></g></g>`,
		"fallback": "vscode-icons:file-type-go-package",
	});
}

export default Component;
