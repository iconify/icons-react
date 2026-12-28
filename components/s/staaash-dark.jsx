import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gb3o92tnk.css';
import '../../css/q/q6tku1hla.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gb3o92tnk"/><path class="q6tku1hla"/>`,
		"fallback": "selfhst:staaash-dark",
	});
}

export default Component;
