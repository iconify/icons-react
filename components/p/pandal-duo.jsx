import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_w-zzgji.css';
import '../../css/w/wbuijey0c.css';
import '../../css/a/ab7x5_bry.css';
import '../../css/n/ny379ofjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k_w-zzgji"/><path class="wbuijey0c"/><path class="ab7x5_bry wm-a"/><path class="ny379ofjh"/></g>`,
		"fallback": "withicons:pandal-duo",
	});
}

export default Component;
