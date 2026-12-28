import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v72wjjzip.css';
import '../../css/z/zgoocpfqe.css';
import '../../css/j/jc8mxr8ul.css';
import '../../css/p/p5iiwl7lj.css';
import '../../css/h/hkd5473sr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v72wjjzip"/><path class="zgoocpfqe"/><path class="jc8mxr8ul"/><path class="p5iiwl7lj"/><path class="hkd5473sr"/>`,
		"fallback": "flag:ck-1x1",
	});
}

export default Component;
