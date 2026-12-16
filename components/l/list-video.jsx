import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ifnanabxx.css';
import '../../css/u/ue9twdbkn.css';
import '../../css/j/jpy9xkbgo.css';
import '../../css/y/y-oyn87qd.css';
import '../../css/g/gl1izrbwa.css';
import '../../css/u/u9rprlhkv.css';
import '../../css/l/l4ft7zbfp.css';
import '../../css/m/m2nezraml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ifnanabxx wm-shadow"/><path class="ue9twdbkn wm-k"/><path class="jpy9xkbgo wm-k"/><path class="wm-a y-oyn87qd"/><path class="gl1izrbwa wm-a"/><path class="u9rprlhkv wm-a"/><path class="l4ft7zbfp wm-a"/><path class="m2nezraml wm-a"/>`,
		"fallback": "withicons-pastel:list-video",
	});
}

export default Component;
