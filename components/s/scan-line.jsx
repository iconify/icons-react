import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vsmh0hb3g.css';
import '../../css/w/wi2rp9biz.css';
import '../../css/x/xhnfnnbxi.css';
import '../../css/n/negvg-bgv.css';
import '../../css/c/cq9ww5f2y.css';
import '../../css/p/pefabhbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="vsmh0hb3g wm-shadow"/><path class="wi2rp9biz"/><path class="xhnfnnbxi"/><path class="negvg-bgv"/><path class="cq9ww5f2y wm-shine"/><path class="pefabhbls wm-deco"/></g>`,
		"fallback": "withicons-sticker:scan-line",
	});
}

export default Component;
