import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmo9tlb1w.css';
import '../../css/m/mug8bcccv.css';
import '../../css/z/zbrr10b9n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmo9tlb1w"/><path class="mug8bcccv"/><path class="zbrr10b9n"/>`,
		"fallback": "selfhst:lychee-light",
	});
}

export default Component;
