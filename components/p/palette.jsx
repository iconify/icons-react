import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mv49b7kud.css';
import '../../css/j/juw7pl-xt.css';
import '../../css/c/chrg4-b0i.css';
import '../../css/g/gwldqt31a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mv49b7kud"/><path class="juw7pl-xt"/><path class="chrg4-b0i"/><path class="gwldqt31a"/></g>`,
		"fallback": "kubai-line:palette",
	});
}

export default Component;
