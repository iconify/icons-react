import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hh7tztbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hh7tztbtn"/>`,
		"fallback": "kubai-line:arrow-big-left",
	});
}

export default Component;
