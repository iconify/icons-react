import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gzp4ynsvj.css';
import '../../css/o/ogqksdbvq.css';
import '../../css/j/ju668bbaj.css';
import '../../css/v/vxmehubla.css';
import '../../css/l/luoc699zf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gzp4ynsvj wm-shadow"/><path class="ogqksdbvq wm-shadow"/><path class="ju668bbaj"/><path class="vxmehubla"/><path class="luoc699zf"/></g>`,
		"fallback": "withicons-brutal:contact-round",
	});
}

export default Component;
