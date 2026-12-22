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
		"content": `<style>.fkb_h7bzy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7H4c-.23 0-.296-.313-.086-.406l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.21.093.143.406-.086.406zM3 21h18M6 11v6m4-6v6m4-6v6m4-6v6");
}

.ft5dv1b6b {
  fill: none;
}

.kqmc0khcw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 7H4c-.1 0-.187-.07-.208-.168a.21.21 0 0 1 .122-.238l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.092.041.142.14.122.238A.21.21 0 0 1 20 7Z");
}
</style><g class="ft5dv1b6b"><path class="kqmc0khcw"/><path class="fkb_h7bzy"/></g>`,
		"fallback": "coolicons:bank-duotone",
	});
}

export default Component;
