import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zffbq5bgd.css';
import '../../css/h/h1wv8ibzq.css';
import '../../css/v/vimdwrbtz.css';
import '../../css/u/ugweh01dp.css';
import '../../css/u/ul437lbcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="zffbq5bgd"/><path class="h1wv8ibzq wm-k"/><path class="vimdwrbtz wm-a"/><path class="ugweh01dp wm-k"/><path class="ul437lbcf wm-a"/></g>`,
		"fallback": "withicons:calendar-cog-sketch",
	});
}

export default Component;
