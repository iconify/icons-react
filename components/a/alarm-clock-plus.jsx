import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/g/glq-1qbjg.css';
import '../../css/q/qkxrek4rq.css';
import '../../css/h/hns__zbjf.css';
import '../../css/j/j30qw3b6q.css';
import '../../css/y/yu07_8bfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="glq-1qbjg"/><path class="qkxrek4rq wm-shine"/><path class="hns__zbjf wm-k"/><path class="j30qw3b6q wm-a"/><path class="wm-s yu07_8bfl"/></g>`,
		"fallback": "withicons-kawaii:alarm-clock-plus",
	});
}

export default Component;
