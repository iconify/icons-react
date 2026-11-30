import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fey8bpb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fey8bpb3x"/>`,
		"fallback": "kineticons:clojure-logo-filled",
	});
}

export default Component;
