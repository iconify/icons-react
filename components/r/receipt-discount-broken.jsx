import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/j/jz4cpibsf.css';
import '../../css/f/fawrg7bdj.css';
import '../../css/q/qd_-lobrj.css';
import '../../css/y/yltgegbrx.css';
import '../../css/l/l5kfq4lzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="jz4cpibsf"/><path class="fawrg7bdj"/><path class="qd_-lobrj"/><path class="yltgegbrx"/><path class="l5kfq4lzw"/></g>`,
		"fallback": "fmicon:receipt-discount-broken",
	});
}

export default Component;
