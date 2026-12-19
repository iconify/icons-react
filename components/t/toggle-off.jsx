import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asswoyuel.css';
import '../../css/c/cna48gb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asswoyuel"/><path class="cna48gb8h"/></g>`,
		"fallback": "fmicon:toggle-off",
	});
}

export default Component;
