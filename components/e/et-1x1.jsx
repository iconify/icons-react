import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgk6xsn-a.css';
import '../../css/u/uxk3bcbxt.css';
import '../../css/w/w7-zfdcjj.css';
import '../../css/g/gzvk8k5xy.css';
import '../../css/a/azsk5kbgs.css';
import '../../css/z/z1gp_hbpk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgk6xsn-a"/><path class="uxk3bcbxt"/><path class="w7-zfdcjj"/><g transform="translate(256 256)scale(1.42222)"><circle class="gzvk8k5xy"/><g id="SVGuFjNScNY"><path class="azsk5kbgs"/><path class="z1gp_hbpk"/></g><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(72)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(144)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(-144)"/><use width="100%" height="100%" href="#SVGuFjNScNY" transform="rotate(-72)"/></g>`,
		"fallback": "flag:et-1x1",
	});
}

export default Component;
