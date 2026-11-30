import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a3nbpubpw.css';
import '../../css/j/jh6cbgv_w.css';
import '../../css/c/c1-33bchf.css';
import '../../css/m/mqzza6b1l.css';
import '../../css/d/das20s2ez.css';
import '../../css/x/xao2ebc6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a3nbpubpw"/><path class="jh6cbgv_w"/><path class="c1-33bchf"/><path class="mqzza6b1l"/><path class="das20s2ez"/><path class="xao2ebc6f"/></g>`,
		"fallback": "kineticons:arrow-right-line-duotone",
	});
}

export default Component;
