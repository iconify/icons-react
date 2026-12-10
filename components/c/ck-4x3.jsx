import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk6pn2brg.css';
import '../../css/h/hqbzombeh.css';
import '../../css/y/ymljeobsu.css';
import '../../css/k/k_cydbosl.css';
import '../../css/u/ug9ja_b7x.css';
import '../../css/r/rohv827mh.css';
import '../../css/b/b-4su3blj.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk6pn2brg"/><path class="hqbzombeh"/><path class="ymljeobsu"/><path class="k_cydbosl"/><path class="ug9ja_b7x"/><path class="rohv827mh"/><path class="b-4su3blj"/>`,
		"fallback": "flag:ck-4x3",
	});
}

export default Component;
