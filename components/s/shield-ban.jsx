import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wzuye7bdg.css';
import '../../css/i/i1v6ehc1q.css';
import '../../css/l/l4zd81lns.css';
import '../../css/k/k_4qfddiz.css';
import '../../css/y/yfs7ugbpf.css';
import '../../css/o/o7y68obcz.css';
import '../../css/a/ang8pkbsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow wzuye7bdg"/><path class="i1v6ehc1q"/><path class="l4zd81lns"/><path class="k_4qfddiz"/><path class="wm-shine yfs7ugbpf"/><path class="o7y68obcz wm-deco"/><path class="ang8pkbsr wm-deco"/></g>`,
		"fallback": "withicons-sticker:shield-ban",
	});
}

export default Component;
