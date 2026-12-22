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

.ljkexcczi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.983M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-2 12c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}

.tu7y_5w5o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.036 9l-3.814-.157l-.725.973c-.171.23-.423.374-.65.541a7 7 0 0 0-.914.806a6.8 6.8 0 0 0-1.365 2.061c-.956 2.21-.631 4.673.415 6.786V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6l6 6ZM17 8l-4-4v2a2.003 2.003 0 0 0 2 2Zm0 13c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}
</style><g class="ft5dv1b6b"><path class="tu7y_5w5o"/><path class="ljkexcczi"/></g>`,
		"fallback": "coolicons:file-pin-corner-duotone",
	});
}

export default Component;
