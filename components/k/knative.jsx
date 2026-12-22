import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/di6rydb5c.css';
import '../../css/m/mo7t5n3sk.css';
import '../../css/u/ucvmwobkg.css';
import '../../css/e/eotmn9b9v.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="di6rydb5c"/><path class="mo7t5n3sk"/><path class="ucvmwobkg"/><path class="eotmn9b9v"/>`,
		"fallback": "devicon:knative",
	});
}

export default Component;
