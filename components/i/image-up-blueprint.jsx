import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tnwz9mb8x.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/x/xpdewob6q.css';
import '../../css/t/tdfgkjbum.css';
import '../../css/n/nou8tc8xt.css';
import '../../css/i/iw49y4eyx.css';
import '../../css/k/kl572bcvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="tnwz9mb8x wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="wm-k xpdewob6q"/><path class="tdfgkjbum wm-a"/><path class="nou8tc8xt wm-s"/><path class="iw49y4eyx wm-k"/><path class="kl572bcvo wm-s"/></g>`,
		"fallback": "withicons:image-up-blueprint",
	});
}

export default Component;
