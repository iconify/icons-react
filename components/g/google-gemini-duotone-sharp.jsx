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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.quvirxesm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3c0 3.8 5.2 9 9 9c-3.8 0-9 5.2-9 9c0-3.8-5.2-9-9-9c3.8 0 9-5.2 9-9");
}

.um-5pacsf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 12c-3.808.005-8.995 5.192-9 9c-.005-3.808-5.192-8.995-9-9c3.808-.005 8.995-5.192 9-9c.005 3.808 5.192 8.995 9 9");
}
</style><g class="ft5dv1b6b"><path class="um-5pacsf"/><path class="quvirxesm"/></g>`,
		"fallback": "coolicons:google-gemini-duotone-sharp",
	});
}

export default Component;
