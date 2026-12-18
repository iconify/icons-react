import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tjzqsdgnt.css';
import '../../css/q/qhh0m9swj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tjzqsdgnt"/><path class="qhh0m9swj"/>`,
		"fallback": "selfhst:screenmeet-dark",
	});
}

export default Component;
