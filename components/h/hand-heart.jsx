import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bs2jrgb_p.css';
import '../../css/t/twva-klrc.css';
import '../../css/c/czjpmrb8r.css';
import '../../css/f/fptcz-kjf.css';
import '../../css/l/ljpswqdym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="bs2jrgb_p wm-shadow"/><path class="twva-klrc wm-shadow"/><path class="czjpmrb8r"/><path class="fptcz-kjf"/><path class="ljpswqdym"/></g>`,
		"fallback": "withicons-brutal:hand-heart",
	});
}

export default Component;
