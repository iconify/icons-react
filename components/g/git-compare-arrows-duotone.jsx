import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hwf573-1v.css';
import '../../css/q/qy6s686ad.css';
import '../../css/w/w1lpoccej.css';
import '../../css/k/kk2h1dnjo.css';
import '../../css/e/exxg4mb0x.css';
import '../../css/a/ame98ebcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hwf573-1v"/><path class="qy6s686ad"/><path class="w1lpoccej"/><path class="kk2h1dnjo"/><path class="exxg4mb0x"/><path class="ame98ebcd"/></g>`,
		"fallback": "kineticons:git-compare-arrows-duotone",
	});
}

export default Component;
