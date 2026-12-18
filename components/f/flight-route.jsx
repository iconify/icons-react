import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-cr8_bsa.css';
import '../../css/e/e073v668f.css';
import '../../css/a/a3y1ihc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t-cr8_bsa"/><circle class="e073v668f"/><path class="a3y1ihc2f"/><line x1="4.82" x2="5.35" y1="15.28" y2="14.18"/><line x1="6.82" x2="7.53" y1="11.55" y2="10.53"/><line x1="16.65" x2="17.35" y1="10.77" y2="11.83"/><line x1="18.78" x2="19.33" y1="14.44" y2="15.61"/></g>`,
		"fallback": "nodo:flight-route",
	});
}

export default Component;
