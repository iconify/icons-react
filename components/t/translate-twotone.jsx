import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuu84xdip.css';
import '../../css/x/xfxx859vj.css';
import '../../css/s/sl25t2bxi.css';
import '../../css/w/wx9etmbos.css';
import '../../css/d/dgx8jqbqx.css';
import '../../css/b/bupgwibqh.css';
import '../../css/c/cq0a5vbeg.css';
import '../../css/a/a-02erbua.css';
import '../../css/l/lzkb-nbnu.css';
import '../../css/e/e4t4bbbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uuu84xdip"/><path class="xfxx859vj"/><path class="sl25t2bxi"/><path class="wx9etmbos"/><path class="dgx8jqbqx"/><path class="bupgwibqh"/><path class="cq0a5vbeg"/><path class="a-02erbua"/><path class="lzkb-nbnu"/><path class="e4t4bbbpp"/></g>`,
		"fallback": "fmicon:translate-twotone",
	});
}

export default Component;
