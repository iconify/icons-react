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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.f2ys15gyy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 10a4 4 0 1 1 8 0a4 4 0 0 1-8 0m-2.017 8.595a8.275 8.275 0 0 1 12.034 0a1 1 0 0 1-.139 1.495a10 10 0 0 1-11.756 0a1 1 0 0 1-.139-1.495");
}

.rlg_zjbrt {
  d: path("M13.564 2.123a.999.999 0 1 1-.313 1.975a8 8 0 0 0-2.502 0a1 1 0 1 1-.313-1.975a10 10 0 0 1 3.128 0M6.122 3.91a1 1 0 1 1 1.176 1.618a8 8 0 0 0-1.77 1.77A1 1 0 1 1 3.91 6.122A10 10 0 0 1 6.122 3.91M20.09 6.122a1 1 0 1 1-1.618 1.176a8 8 0 0 0-1.77-1.77a1 1 0 1 1 1.176-1.618a10 10 0 0 1 2.212 2.212M8.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556m-8.034-.342a.999.999 0 1 1 1.975.313a8 8 0 0 0 0 2.502a1 1 0 1 1-1.975.313a10 10 0 0 1 0-3.128m19.354 3.781a1 1 0 0 1-1.575-.966a8 8 0 0 0 0-2.502a1 1 0 1 1 1.975-.313a10 10 0 0 1 0 3.128a1 1 0 0 1-.4.653m-14.82 3.738a8.28 8.28 0 0 1 10.686 0q.631-.566 1.129-1.253a1.002 1.002 0 0 1 1.618 1.176a10 10 0 0 1-2.212 2.212a1 1 0 0 1-1.318-.125a6.2 6.2 0 0 0-2.075-1.452a6.27 6.27 0 0 0-7.045 1.452a1 1 0 0 1-1.318.125a10 10 0 0 1-2.212-2.212a1 1 0 0 1 .221-1.397a1 1 0 0 1 1.397.221q.498.687 1.129 1.253m3.126 3.522a1 1 0 0 1 .966-1.575a8 8 0 0 0 2.502 0a1 1 0 1 1 .313 1.975a10 10 0 0 1-3.128 0a1 1 0 0 1-.653-.4");
}
</style><g class="cuyn6tgcc"><path class="f2ys15gyy"/><path class="rlg_zjbrt"/></g>`,
		"fallback": "coolicons:circle-dashed-user-bulk-sharp",
	});
}

export default Component;
