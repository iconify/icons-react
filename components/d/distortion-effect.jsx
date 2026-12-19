import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ner4nrl4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ner4nrl4g"/>`,
		"fallback": "qingicon:distortion-effect",
	});
}

export default Component;
