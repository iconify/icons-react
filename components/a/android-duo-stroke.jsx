import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afswlmpfc.css';
import '../../css/n/n123_-b-i.css';
import '../../css/u/u7vpg2w6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afswlmpfc"/><path class="n123_-b-i"/><path class="u7vpg2w6h"/>`,
		"fallback": "pikaicons:android-duo-stroke",
	});
}

export default Component;
