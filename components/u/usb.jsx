import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/ubo5exhje.css';
import '../../css/w/wlliavbne.css';
import '../../css/s/svhqd7bzv.css';
import '../../css/c/cejg8jb5c.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGdaYrLdrA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ubo5exhje"/></mask><mask id="SVGOfn2idrh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wlliavbne"/></mask></defs><g mask="url(#SVGOfn2idrh)"><g mask="url(#SVGdaYrLdrA)"><path class="svhqd7bzv"/></g></g><path class="cejg8jb5c"/></g>`,
		"fallback": "kubai-duotone:usb",
	});
}

export default Component;
