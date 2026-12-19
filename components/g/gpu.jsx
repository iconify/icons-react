import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jzcax2b0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jzcax2b0b"/>`,
		"fallback": "qingicon:gpu",
	});
}

export default Component;
