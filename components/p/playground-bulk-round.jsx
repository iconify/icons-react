import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.pb6lj3bbt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.015 4.609a5 5 0 0 1 1.95 1.706c.927 1.367 1.279 3.138 1.62 4.738c.249 1.162.537 2.314.785 3.477c.166.773.327 1.55.556 2.307C17.596 19.046 18.607 20 21 20a1 1 0 0 1 0 2c-2.011 0-3.798-.598-4.965-2.315c-.467-.689-.782-1.474-1.023-2.267c-.246-.812-.421-1.643-.597-2.471c-.249-1.162-.537-2.314-.785-3.477c-.166-.773-.327-1.55-.556-2.307c-.182-.6-.41-1.203-.764-1.724a3 3 0 0 0-1.17-1.031C10.48 6.087 9.726 6 9 6a1 1 0 0 1 0-2c1.03 0 2.081.155 3.015.609");
}

.t7ua89b-c {
  d: path("M4 3v5h4V3a1 1 0 0 1 2 0v18a1 1 0 0 1-2 0v-3H4v3a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m0 9h4v-2H4Zm0 2v2h4v-2Z");
}
</style><g class="cuyn6tgcc"><path class="pb6lj3bbt"/><path class="t7ua89b-c"/></g>`,
		"fallback": "coolicons:playground-bulk-round",
	});
}

export default Component;
