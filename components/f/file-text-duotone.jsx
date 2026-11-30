import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/t/t9stt5rev.css';
import '../../css/j/jlty29b0j.css';
import '../../css/f/fml2qzxuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="t9stt5rev"/><path class="jlty29b0j"/><path class="fml2qzxuh"/></g>`,
		"fallback": "kineticons:file-text-duotone",
	});
}

export default Component;
