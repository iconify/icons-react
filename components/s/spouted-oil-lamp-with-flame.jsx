import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wv5t87b6g.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wv5t87b6g"/>`,
		"fallback": "pinhead:spouted-oil-lamp-with-flame",
	});
}

export default Component;
