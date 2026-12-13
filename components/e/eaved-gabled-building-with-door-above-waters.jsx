import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zsbb3ckyr.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zsbb3ckyr"/>`,
		"fallback": "pinhead:eaved-gabled-building-with-door-above-waters",
	});
}

export default Component;
