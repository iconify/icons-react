import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jqc02tg-l {
  fill: currentColor;
  d: path("M12.043 6.485a3.3 3.3 0 0 1 1.536.199c1.358.52 1.72 1.998 1.255 3.212l-.962 2.768a.5.5 0 0 1-.968-.23c-.61.36-1.317.566-2.064.566A1.84 1.84 0 0 1 9 11.16v-.235c0-1.066.808-1.959 1.868-2.065l3.129-.312a1.24 1.24 0 0 0-.777-.93a2.3 2.3 0 0 0-1.063-.14c-.35.041-.62.168-.782.353a.5.5 0 0 1-.75-.661c.374-.424.904-.625 1.418-.685M6.595 2.51a.5.5 0 0 1 .402.438l1 9.5a.5.5 0 0 1-.994.106L6.734 10H3.38l-1.438 2.732a.5.5 0 0 1-.885-.465l5-9.5l.044-.069a.5.5 0 0 1 .494-.19m4.373 7.346c-.55.055-.968.518-.968 1.07v.235c0 .464.376.84.84.84a3.07 3.07 0 0 0 2.983-2.34l.022-.093zM3.906 9H6.63l-.454-4.31z");
}
</style><path class="jqc02tg-l"/>`,
		"fallback": "fluent:text-rich-16-regular",
	});
}

export default Component;
