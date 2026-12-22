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

.nbxjtuhgb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2.664M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-5 8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.qf3k35b1l {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-.922l-3.48-.041h-.001v.001l-.442 1.076a1.7 1.7 0 0 1-.311.498a1.5 1.5 0 0 1-.911.506a4.01 4.01 0 0 0-3.356 3.352l-.046 4.58V19c-.001.347.044.693.133 1.028V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}
</style><g class="ft5dv1b6b"><path class="qf3k35b1l"/><path class="nbxjtuhgb"/></g>`,
		"fallback": "coolicons:file-settings-corner-duotone",
	});
}

export default Component;
