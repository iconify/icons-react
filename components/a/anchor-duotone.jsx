import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/jrvrb6xtg.css';
import '../../css/z/zqmigyeqs.css';
import '../../css/p/pt-3kkb2k.css';
import '../../css/l/lyh8c17jd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="jrvrb6xtg"/><path class="zqmigyeqs"/><path class="pt-3kkb2k"/><path class="lyh8c17jd"/></g>`,
		"fallback": "kineticons:anchor-duotone",
	});
}

export default Component;
