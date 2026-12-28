import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q124a42si.css';
import '../../css/y/yjpyoppgp.css';
import '../../css/z/za8xu5b8o.css';
import '../../css/z/zvq16rb0v.css';
import '../../css/p/p52ru0bil.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q124a42si"/><path class="yjpyoppgp"/><path class="za8xu5b8o"/><circle class="zvq16rb0v"/><path class="p52ru0bil"/>`,
		"fallback": "flag:np-4x3",
	});
}

export default Component;
