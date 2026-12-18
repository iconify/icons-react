import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d0752acyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d0752acyy"/>`,
		"fallback": "pikaicons:file-02",
	});
}

export default Component;
