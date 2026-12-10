import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk6pn2brg.css';
import '../../css/k/k_cydbosl.css';
import '../../css/x/xepjmkbux.css';
import '../../css/r/rohv827mh.css';
import '../../css/l/lxzzjdbuq.css';
import '../../css/a/aod_1-bwr.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk6pn2brg"/><path class="k_cydbosl"/><path class="xepjmkbux"/><path class="rohv827mh"/><path class="lxzzjdbuq"/><path class="aod_1-bwr"/>`,
		"fallback": "flag:hm-4x3",
	});
}

export default Component;
