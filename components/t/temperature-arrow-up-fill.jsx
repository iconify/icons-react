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
		"content": `<style>.eeqtdmb_v {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M3 6C3 3.2386 5.2386 1 8 1C10.7614 1 13 3.2386 13 6L13 11.101C14.282 12.4094 15 14.1682 15 16C15 19.866 11.866 23 8 23C4.134 23 1 19.866 1 16C1 14.1682 1.718 12.4094 3 11.101ZM9 12.6459L9 7.5C9 6.9477 8.5523 6.5 8 6.5C7.4477 6.5 7 6.9477 7 7.5L7 12.6459C5.5167 13.0881 4.5 14.4522 4.5 16C4.5 17.933 6.067 19.5 8 19.5C9.933 19.5 11.5 17.933 11.5 16C11.5 14.4522 10.4833 13.0881 9 12.6459Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qj_hjsb6x {
  fill: currentColor;
  d: path("M9.5 16C9.5 16.8285 8.8285 17.5 8 17.5C7.1716 17.5 6.5 16.8285 6.5 16C6.5 15.1716 7.1716 14.5 8 14.5C8.8285 14.5 9.5 15.1716 9.5 16Z");
  stroke: none;
}

.tfg_xpt2q {
  d: path("M19 8L19 2M16 5L19 2L22 5");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="eeqtdmb_v"/><path class="qj_hjsb6x"/><path class="tfg_xpt2q"/></g>`,
		"fallback": "keyline-icons:temperature-arrow-up-fill",
	});
}

export default Component;
