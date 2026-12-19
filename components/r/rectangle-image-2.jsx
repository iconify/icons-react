import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tps6g64jf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tps6g64jf"/>`,
		"fallback": "qingicon:rectangle-image-2",
	});
}

export default Component;
