import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/apwbmuv8y.css';
import '../../css/s/sc7hf4byg.css';
import '../../css/k/k_7wwf8-q.css';
import '../../css/r/rkvq_t7hb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="apwbmuv8y"/><path class="sc7hf4byg"/><path class="k_7wwf8-q"/><path class="rkvq_t7hb"/>`,
		"fallback": "devicon:apachejmeter",
	});
}

export default Component;
