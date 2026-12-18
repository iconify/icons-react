import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uzd4ezirw.css';
import '../../css/x/xx51mfhpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uzd4ezirw"/><path class="xx51mfhpq"/>`,
		"fallback": "pikaicons:information-circle-duo-stroke",
	});
}

export default Component;
