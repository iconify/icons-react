import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kw3_hbc7y.css';
import '../../css/y/yfzuobbii.css';

const viewBox = {"width":855.82,"height":797.278};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kw3_hbc7y"/><path class="yfzuobbii"/>`,
		"fallback": "thesvg-color:sony-music",
	});
}

export default Component;
