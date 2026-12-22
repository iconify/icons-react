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
		"content": `<style>.c5hqvob1z {
  fill: currentColor;
  d: path("M4 8h4V3a1 1 0 0 1 2 0v1.053c1.642.185 3.018.868 3.965 2.262c.927 1.367 1.279 3.138 1.62 4.738c.249 1.162.537 2.314.785 3.477c.166.773.327 1.55.556 2.307C17.596 19.046 18.607 20 21 20a1 1 0 0 1 0 2c-2.011 0-3.798-.598-4.965-2.315c-.467-.689-.782-1.474-1.023-2.267c-.246-.812-.421-1.643-.597-2.471c-.249-1.162-.537-2.314-.785-3.477c-.166-.773-.327-1.55-.556-2.307c-.182-.6-.41-1.203-.764-1.724c-.563-.83-1.342-1.221-2.31-1.369V21a1 1 0 0 1-2 0v-3H4v3a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm0 2v2h4v-2Zm4 4H4v2h4Z");
}
</style><path class="c5hqvob1z"/>`,
		"fallback": "coolicons:playground-fill-sharp",
	});
}

export default Component;
