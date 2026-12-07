import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a1sy7bb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a1sy7bb7r"/>`,
		"fallback": "vadivam:bug-x",
	});
}

export default Component;
