import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kmhy8jb0g.css';
import '../../css/q/qy6sn621w.css';
import '../../css/x/x7sqqbcqa.css';
import '../../css/u/uz8m-fbvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kmhy8jb0g wm-k"/><path class="qy6sn621w wm-k"/><path class="wm-k x7sqqbcqa"/><path class="uz8m-fbvk wm-k"/>`,
		"fallback": "withicons-bauhaus:choco-strawberry",
	});
}

export default Component;
