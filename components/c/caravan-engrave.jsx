import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z-3jkee3e.css';
import '../../css/b/b6ap4rn8h.css';
import '../../css/v/v58g2cc3j.css';
import '../../css/z/zc30igcwu.css';
import '../../css/o/orz1mjbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="z-3jkee3e"/><path class="b6ap4rn8h wm-shadow"/><path class="v58g2cc3j"/><path class="zc30igcwu"/><path class="orz1mjbka"/></g>`,
		"fallback": "withicons:caravan-engrave",
	});
}

export default Component;
