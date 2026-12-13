import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a82mqikdl {
  fill: var(--svg-color--039475, #039475);
  d: path("M12.9 22v-.03H4.67c-1.54.01-2.48 1.45-1.8 2.8c1.5 3 3.93 4.88 7.3 5.05c3.71.18 7.43.08 11.14.04a3.8 3.8 0 0 0 3.44-2.7a3.96 3.96 0 0 0-3.82-5.2H12.9m3.37-9.92h-5.31a3.94 3.94 0 0 0-3.81 4.78a3.9 3.9 0 0 0 3.84 3.12c3.27.01 6.53-.03 9.8.02a6.12 6.12 0 0 1 6.12 6.96c-.02.2.05.4.08.57c.17-.1.37-.18.5-.32a8.8 8.8 0 0 0 2.43-6.36a8.77 8.77 0 0 0-8.8-8.77zM4.9 17.5l.17-.04c0-.18.04-.36.04-.53c-.01-.52-.1-1.06-.03-1.57a6.2 6.2 0 0 1 6.18-5.35h16.1c1.6-.02 2.5-1.5 1.75-2.9c-1.71-3.24-4.39-4.97-8.07-5q-4.99-.06-9.98 0q-1.08-.01-2.13.22A8.96 8.96 0 0 0 4.87 17.5");
}

.k-6a1rzfj {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.88 6.6a1.2 1.2 0 0 1-1.15-1.08c-.02-.6.48-1.1 1.1-1.13s1.12.43 1.15 1.05a1.1 1.1 0 0 1-1.1 1.17");
}
</style><path id="SVGA4PEreja" class="a82mqikdl"/><use href="#SVGA4PEreja"/><path class="k-6a1rzfj"/>`,
		"fallback": "vscode-icons:file-type-snakemake",
	});
}

export default Component;
