import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c7d7l4bzo.css';
import '../../css/h/h5aasnoaq.css';
import '../../css/b/b4_cztb-h.css';
import '../../css/n/n6-iwybvt.css';
import '../../css/r/rtux7lbzf.css';
import '../../css/l/lf0e7sbly.css';
import '../../css/m/mozpx13vk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c7d7l4bzo"/><path class="h5aasnoaq"/><path class="b4_cztb-h"/><path class="n6-iwybvt"/><path class="rtux7lbzf"/><path class="lf0e7sbly"/><path class="mozpx13vk"/></g>`,
		"fallback": "kineticons:image-off-duotone",
	});
}

export default Component;
