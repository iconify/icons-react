import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.i_77596qe {
  fill: currentColor;
  d: path("M19 12q0-.217-.01-.432q-.01-.214-.015-.426q-.02-.25-.173-.413q-.154-.163-.404-.183L5.654 9.748q-.27-.02-.462.164T5 10.364v3.253q0 .27.192.452t.462.164l12.744-.798q.25-.02.404-.183t.173-.413q.006-.212.015-.417q.01-.205.01-.422m1 0q0 .212-.01.444q-.01.233-.015.468q-.03.62-.475 1.047t-1.066.476l-12.713.798q-.702.05-1.212-.432Q4 14.319 4 13.617v-3.253q0-.702.51-1.184t1.211-.432l12.714.798q.62.05 1.065.479t.475 1.044q.006.254.016.487q.009.233.009.444m-15-.858v3.09v-4.484z");
}
</style><path class="i_77596qe"/>`,
		"fallback": "material-symbols-light:beam-low-outline-rounded",
	});
}

export default Component;
