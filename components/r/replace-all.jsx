import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x7outq79h.css';
import '../../css/c/c6cv8hb4e.css';
import '../../css/n/n42myvbxc.css';
import '../../css/n/nmxxrgb0o.css';
import '../../css/c/ckic7bc0a.css';
import '../../css/c/ckha4vb6g.css';
import '../../css/s/s95lbnf6z.css';
import '../../css/z/zoziyrypx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x7outq79h"/><path class="c6cv8hb4e"/><path class="n42myvbxc"/><path class="nmxxrgb0o"/><path class="ckic7bc0a"/><path class="ckha4vb6g"/><path class="s95lbnf6z"/><path class="zoziyrypx"/></g>`,
		"fallback": "matita:replace-all",
	});
}

export default Component;
