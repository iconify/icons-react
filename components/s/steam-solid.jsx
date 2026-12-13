import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrjy3rbqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nrjy3rbqw"/>`,
		"fallback": "iconaut:steam-solid",
	});
}

export default Component;
