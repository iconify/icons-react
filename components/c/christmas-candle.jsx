import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/msed1qb4e.css';
import '../../css/j/jvdhk5s2v.css';
import '../../css/r/r0kxrrizs.css';
import '../../css/f/fq4dapq4u.css';
import '../../css/v/vvq8e7xwh.css';
import '../../css/g/g08bsuyqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="msed1qb4e wm-k"/><path class="jvdhk5s2v wm-a"/><path class="r0kxrrizs wm-a"/><path class="fq4dapq4u wm-a"/><path class="vvq8e7xwh wm-k"/><path class="g08bsuyqk wm-s"/>`,
		"fallback": "withicons-bauhaus:christmas-candle",
	});
}

export default Component;
